//
//  HelloNativeViewController.swift
//  ImageGalleryApp
//
//  Created by Praveen Poswal on 21/07/26.
//

import UIKit

class HelloNativeViewController: UIViewController {
  override func viewDidLoad() {
    super.viewDidLoad()
    view.backgroundColor = .white

    let label = UILabel()
    label.text = "Hello iOS"
    label.font = .systemFont(ofSize: 28, weight: .bold)
    label.textAlignment = .center
    label.translatesAutoresizingMaskIntoConstraints = false
    view.addSubview(label)

    let closeButton = UIButton(type: .system)
    closeButton.setTitle("Close", for: .normal)
    closeButton.translatesAutoresizingMaskIntoConstraints = false
    closeButton.addTarget(self, action: #selector(closeTapped), for: .touchUpInside)
    view.addSubview(closeButton)

    NSLayoutConstraint.activate([
      label.centerXAnchor.constraint(equalTo: view.centerXAnchor),
      label.centerYAnchor.constraint(equalTo: view.centerYAnchor),
      closeButton.topAnchor.constraint(equalTo: label.bottomAnchor, constant: 24),
      closeButton.centerXAnchor.constraint(equalTo: view.centerXAnchor),
    ])
  }

  @objc private func closeTapped() {
    dismiss(animated: true)
  }
}

